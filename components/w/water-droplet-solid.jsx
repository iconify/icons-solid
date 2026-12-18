import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h0_c9ib6q.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="h0_c9ib6q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:water-droplet-solid"} {...others} />);
}

export default Component;
