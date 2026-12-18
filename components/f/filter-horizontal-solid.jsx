import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fgcxdtbbp.css';
import '../../css/i/i61kclfsq.css';
import '../../css/m/mqjut-bqd.css';
import '../../css/o/obw-yub7h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fgcxdtbbp"/><path class="i61kclfsq"/><path class="mqjut-bqd"/><path class="obw-yub7h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-horizontal-solid"} {...others} />);
}

export default Component;
