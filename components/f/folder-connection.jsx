import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/b/bzrqyubzy.css';
import '../../css/d/diu2gx4cf.css';
import '../../css/w/wpj35z48c.css';
import '../../css/v/vvno8kzyb.css';
import '../../css/m/m27fmxbja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="bzrqyubzy"/><path class="diu2gx4cf"/><path class="wpj35z48c"/><path class="vvno8kzyb"/><path class="m27fmxbja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-connection"} {...others} />);
}

export default Component;
