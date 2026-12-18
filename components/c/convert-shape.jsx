import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ovrhtybcd.css';
import '../../css/h/h895evbwb.css';
import '../../css/l/l6il7sbga.css';
import '../../css/c/cxcd3v28b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ovrhtybcd"/><path class="h895evbwb"/><path class="l6il7sbga"/><path class="cxcd3v28b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:convert-shape"} {...others} />);
}

export default Component;
