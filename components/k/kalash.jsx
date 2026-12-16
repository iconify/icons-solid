import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r91qjzs_d.css';
import '../../css/e/ez25u-byy.css';
import '../../css/r/rp86djbod.css';
import '../../css/w/wi-29_bts.css';
import '../../css/e/eehgvvbge.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r91qjzs_d wm-a"/><path class="ez25u-byy wm-a"/><path class="rp86djbod wm-k"/><path class="wi-29_bts wm-k"/><path class="eehgvvbge wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:kalash"} {...others} />);
}

export default Component;
