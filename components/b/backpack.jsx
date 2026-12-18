import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yllwa9b4x.css';
import '../../css/f/f0pnr5b0u.css';
import '../../css/v/vy-ncib-z.css';
import '../../css/h/hwifnpb2v.css';
import '../../css/a/aewalzb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yllwa9b4x"/><path class="f0pnr5b0u"/><path class="vy-ncib-z"/><path class="hwifnpb2v"/><path class="aewalzb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:backpack"} {...others} />);
}

export default Component;
