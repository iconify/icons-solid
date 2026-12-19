import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/a/ay8borb3r.css';
import '../../css/b/b2zsexb8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ay8borb3r"/><path class="b2zsexb8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:celo-celo-broken"} {...others} />);
}

export default Component;
