import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ylzakjb8x.css';
import '../../css/a/amg1rwo6z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ylzakjb8x"/><path class="amg1rwo6z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alert-triangle-contrast"} {...others} />);
}

export default Component;
