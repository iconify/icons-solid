import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ovh35z7vd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ovh35z7vd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spinnaker-logo-filled"} {...others} />);
}

export default Component;
