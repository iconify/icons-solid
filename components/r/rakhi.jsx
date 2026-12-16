import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j5oxkn6vs.css';
import '../../css/h/h_tsn8bxt.css';
import '../../css/u/utz-g4blp.css';
import '../../css/c/cbq35m44r.css';
import '../../css/t/tgrdqe8nc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j5oxkn6vs"/><circle class="h_tsn8bxt wm-s"/><path class="utz-g4blp"/><circle class="cbq35m44r"/><circle class="tgrdqe8nc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rakhi"} {...others} />);
}

export default Component;
