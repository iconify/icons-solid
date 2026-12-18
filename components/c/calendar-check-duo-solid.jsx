import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y90l3ubmy.css';
import '../../css/u/u4hx5fbol.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y90l3ubmy"/><path class="u4hx5fbol"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-check-duo-solid"} {...others} />);
}

export default Component;
