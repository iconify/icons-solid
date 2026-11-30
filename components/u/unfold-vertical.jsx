import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_ym74azw.css';
import '../../css/y/ygsmcy3pe.css';
import '../../css/r/r181tcznx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v_ym74azw"/><path class="ygsmcy3pe"/><path class="r181tcznx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:unfold-vertical"} {...others} />);
}

export default Component;
