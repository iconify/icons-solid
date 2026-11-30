import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ufzywrbee.css';
import '../../css/q/qiqc24nqb.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ufzywrbee"/><path class="qiqc24nqb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-text-sparkles-filled"} {...others} />);
}

export default Component;
