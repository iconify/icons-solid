import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lups49g3r.css';
import '../../css/z/zq9e9mbye.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lups49g3r"/><path class="zq9e9mbye"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:mail-question-mark-filled"} {...others} />);
}

export default Component;
