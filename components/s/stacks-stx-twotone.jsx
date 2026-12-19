import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/r/rurhrk22h.css';
import '../../css/z/zoj2jwk2t.css';
import '../../css/p/pu8nucbqd.css';
import '../../css/g/g61emccqb.css';
import '../../css/s/s57-ahb4t.css';
import '../../css/v/vxh0z1bst.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="q6jngzbaq"><path class="rurhrk22h"/><path class="zoj2jwk2t"/><path class="pu8nucbqd"/><path class="g61emccqb"/><path class="s57-ahb4t"/><path class="vxh0z1bst"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stacks-stx-twotone"} {...others} />);
}

export default Component;
