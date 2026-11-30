import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ka-jnnbnb.css';
import '../../css/w/w8s5smbbx.css';
import '../../css/m/mb6h3il3s.css';
import '../../css/y/y4f5cjt7t.css';
import '../../css/w/wa0xg_bpy.css';
import '../../css/z/zll8bccxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ka-jnnbnb"/><path class="w8s5smbbx"/><path class="mb6h3il3s"/><path class="y4f5cjt7t"/><path class="wa0xg_bpy"/><path class="zll8bccxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-panel-left-filled"} {...others} />);
}

export default Component;
