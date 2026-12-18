import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/atkrmdy9c.css';
import '../../css/g/gh8bk1b1k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="atkrmdy9c"/><path class="gh8bk1b1k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:log-in-right-duo-stroke"} {...others} />);
}

export default Component;
