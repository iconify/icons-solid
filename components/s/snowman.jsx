import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w0ghe9s2q.css';
import '../../css/s/sa35fbcys.css';
import '../../css/o/op8fq8bzr.css';
import '../../css/u/ujzqlxrlp.css';
import '../../css/m/m6erve-my.css';
import '../../css/p/pqto-0baq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w0ghe9s2q wm-a"/><path class="sa35fbcys wm-k"/><path class="op8fq8bzr wm-k"/><path class="ujzqlxrlp wm-k"/><path class="m6erve-my wm-a"/><path class="pqto-0baq wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:snowman"} {...others} />);
}

export default Component;
