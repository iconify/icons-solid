import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/agcsi-bjr.css';
import '../../css/v/v34c7nyie.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="agcsi-bjr"/><path class="v34c7nyie"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-big-contrast"} {...others} />);
}

export default Component;
