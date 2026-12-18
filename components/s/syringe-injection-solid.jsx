import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oi5d4o_ho.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oi5d4o_ho"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:syringe-injection-solid"} {...others} />);
}

export default Component;
