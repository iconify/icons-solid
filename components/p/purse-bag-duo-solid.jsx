import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ld7t1ccyz.css';
import '../../css/g/gh61zbmud.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ld7t1ccyz"/><path class="gh61zbmud"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:purse-bag-duo-solid"} {...others} />);
}

export default Component;
