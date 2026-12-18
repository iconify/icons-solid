import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hvrjvvryw.css';
import '../../css/g/g58jcsbws.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hvrjvvryw"/><path clip-rule="evenodd" class="g58jcsbws"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:github-duo-stroke"} {...others} />);
}

export default Component;
