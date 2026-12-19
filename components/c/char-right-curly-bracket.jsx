import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/amn8kaccc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="amn8kaccc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-right-curly-bracket"} {...others} />);
}

export default Component;
