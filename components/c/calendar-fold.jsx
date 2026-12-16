import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/alq__slfg.css';
import '../../css/z/zakeu2vym.css';
import '../../css/m/m5hjht4jt.css';
import '../../css/a/asphwnisg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="alq__slfg wm-k"/><path class="wm-k zakeu2vym"/><path class="m5hjht4jt wm-k"/><path class="asphwnisg wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:calendar-fold"} {...others} />);
}

export default Component;
