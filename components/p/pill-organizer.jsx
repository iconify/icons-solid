import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_6yerdir.css';
import '../../css/r/rzyzgqcqn.css';
import '../../css/v/va-feogcq.css';
import '../../css/h/hzts-rb0q.css';
import '../../css/g/gvsr50b4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="h_6yerdir"/><circle class="rzyzgqcqn"/><path class="va-feogcq"/><circle class="hzts-rb0q"/><path class="gvsr50b4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pill-organizer"} {...others} />);
}

export default Component;
