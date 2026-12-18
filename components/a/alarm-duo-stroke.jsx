import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ri7eyjcjv.css';
import '../../css/b/bfr--nb5p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ri7eyjcjv"/><path class="bfr--nb5p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alarm-duo-stroke"} {...others} />);
}

export default Component;
