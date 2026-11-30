import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tqt_l81ny.css';
import '../../css/b/blv_89-fy.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/v0425gb2g.css';
import '../../css/i/ii12zcbkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tqt_l81ny"/><path class="blv_89-fy"/><path class="asiyx6b6t"/><path class="v0425gb2g"/><path class="ii12zcbkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:coffee"} {...others} />);
}

export default Component;
