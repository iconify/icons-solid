import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ers6yypmz.css';
import '../../css/g/g7g7jygva.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ers6yypmz"/><path class="g7g7jygva"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:smartphone-user-round-filled"} {...others} />);
}

export default Component;
