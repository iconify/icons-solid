import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/q/quh5fvlbg.css';
import '../../css/g/giqode_iw.css';
import '../../css/b/b6kbvczwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="quh5fvlbg"/><path class="giqode_iw"/><path class="b6kbvczwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:be"} {...others} />);
}

export default Component;
