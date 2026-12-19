import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/d/dwzkfxx-t.css';
import '../../css/d/diu2gx4cf.css';
import '../../css/c/csv1nf3ai.css';
import '../../css/t/t_lr-gkft.css';
import '../../css/m/m27fmxbja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="dwzkfxx-t"/><path class="diu2gx4cf"/><path class="csv1nf3ai"/><path class="t_lr-gkft"/><path class="m27fmxbja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-connection-twotone"} {...others} />);
}

export default Component;
