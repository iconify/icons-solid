import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xiv-o-bai.css';
import '../../css/f/fbtw6ubha.css';
import '../../css/f/furo9cekm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xiv-o-bai"/><path class="fbtw6ubha"/><path class="furo9cekm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:waves"} {...others} />);
}

export default Component;
