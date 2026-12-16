import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5pfpbb4v.css';
import '../../css/s/s0weksm2q.css';
import '../../css/t/tbg0g9b9q.css';
import '../../css/q/qxybpubsg.css';
import '../../css/s/ssu89wa1b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l5pfpbb4v wm-k"/><path class="s0weksm2q wm-k"/><path class="tbg0g9b9q wm-k"/><path class="qxybpubsg wm-a"/><path class="ssu89wa1b wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:dental-chair"} {...others} />);
}

export default Component;
