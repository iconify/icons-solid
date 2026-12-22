import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fudmh1otq.css';
import '../../css/r/rk_f9lnsv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fudmh1otq"/><path class="rk_f9lnsv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:folder-output-filled"} {...others} />);
}

export default Component;
