import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r4qg4-hck.css';
import '../../css/a/amwsk3_we.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r4qg4-hck"/><path class="amwsk3_we"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-big-duo-solid"} {...others} />);
}

export default Component;
