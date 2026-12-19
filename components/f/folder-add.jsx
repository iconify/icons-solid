import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/u/uxofscbzx.css';
import '../../css/c/czh2zy27u.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="uxofscbzx"/><path class="czh2zy27u"/><path class="uyv-hbc2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-add"} {...others} />);
}

export default Component;
