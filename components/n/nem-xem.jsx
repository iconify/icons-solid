import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/f/fk9ji2bdv.css';
import '../../css/c/crk5c2bhc.css';
import '../../css/a/a81jjxb-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="fk9ji2bdv"/><path class="crk5c2bhc"/><path class="a81jjxb-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nem-xem"} {...others} />);
}

export default Component;
