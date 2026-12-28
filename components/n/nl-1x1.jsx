import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fad2-fb2c.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/x/xyokvnbws.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="fad2-fb2c"/><path class="f8yvg6fch"/><path class="xyokvnbws"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nl-1x1"} {...others} />);
}

export default Component;
