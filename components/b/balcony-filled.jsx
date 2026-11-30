import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vf7_o8btk.css';
import '../../css/f/fqwic9wue.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="vf7_o8btk"/><path class="fqwic9wue"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:balcony-filled"} {...others} />);
}

export default Component;
