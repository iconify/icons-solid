import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/j/j4p2wsb9m.css';
import '../../css/m/mdoy-ok0h.css';
import '../../css/m/myu9vzbbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="j4p2wsb9m"/><path class="mdoy-ok0h"/></g><path class="myu9vzbbz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-up-duo-stroke"} {...others} />);
}

export default Component;
