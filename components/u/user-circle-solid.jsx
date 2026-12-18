import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hpqyi-bzw.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="hpqyi-bzw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-circle-solid"} {...others} />);
}

export default Component;
