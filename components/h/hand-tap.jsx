import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zpasgm9uh.css';
import '../../css/s/sc1ug66ju.css';
import '../../css/x/xf0pbacex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zpasgm9uh"/><path class="sc1ug66ju"/><path class="xf0pbacex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hand-tap"} {...others} />);
}

export default Component;
