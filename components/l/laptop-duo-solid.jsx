import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kv6i54epm.css';
import '../../css/o/o0qkxstkz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kv6i54epm"/><path class="o0qkxstkz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:laptop-duo-solid"} {...others} />);
}

export default Component;
