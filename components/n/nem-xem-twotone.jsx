import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/f/fk9ji2bdv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/m/mnb9uhb3j.css';
import '../../css/m/mtn5qzbxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="fk9ji2bdv"/><g class="q6jngzbaq"><path class="mnb9uhb3j"/><path class="mtn5qzbxa"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nem-xem-twotone"} {...others} />);
}

export default Component;
