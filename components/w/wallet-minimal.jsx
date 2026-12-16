import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/upnunzbuo.css';
import '../../css/w/wwnqih48l.css';
import '../../css/i/izfuab3yg.css';
import '../../css/p/phmp0ns3o.css';
import '../../css/u/um-m4-adc.css';
import '../../css/c/czncjtxqz.css';
import '../../css/k/kivrutbhr.css';
import '../../css/f/fjkz0pbfd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="upnunzbuo wm-shadow"/><path class="wm-k wwnqih48l"/><path class="izfuab3yg wm-k"/><path class="phmp0ns3o wm-k"/><path class="um-m4-adc wm-k"/><path class="czncjtxqz wm-shine"/><path class="kivrutbhr wm-k"/><path class="fjkz0pbfd wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:wallet-minimal"} {...others} />);
}

export default Component;
