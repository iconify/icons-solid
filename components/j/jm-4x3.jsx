import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pc--lu46s.css';
import '../../css/m/m1xbfebow.css';
import '../../css/h/ho2dnqzdg.css';
import '../../css/m/myvnq5wys.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="pc--lu46s"/><path class="m1xbfebow"/><path class="ho2dnqzdg"/><path class="myvnq5wys"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jm-4x3"} {...others} />);
}

export default Component;
