import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m9tdk6-el.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m9tdk6-el"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:switch-circle-to-diamond"} {...others} />);
}

export default Component;
