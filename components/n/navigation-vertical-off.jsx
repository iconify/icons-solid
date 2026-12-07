import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/amxlq7b9r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="amxlq7b9r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:navigation-vertical-off"} {...others} />);
}

export default Component;
