import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9u7brqm.css';
import '../../css/a/a8t35zeeh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zr9u7brqm"/><path class="a8t35zeeh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:whatsapp-contrast"} {...others} />);
}

export default Component;
