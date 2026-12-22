import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exe34v-jr.css';
import '../../css/d/djb5aqbdv.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="exe34v-jr"/><path class="djb5aqbdv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:package-question-mark-filled"} {...others} />);
}

export default Component;
