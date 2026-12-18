import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/o/ouz873bhy.css';
import '../../css/y/y5jpn8nli.css';
import '../../css/h/hz6-6gb1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="ouz873bhy"/><path class="y5jpn8nli"/></g><path class="hz6-6gb1q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-up-duo-solid"} {...others} />);
}

export default Component;
