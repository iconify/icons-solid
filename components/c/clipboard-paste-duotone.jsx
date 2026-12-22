import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ur4w93spx.css';
import '../../css/s/s4wbi-f4t.css';
import '../../css/b/byw5_3baq.css';
import '../../css/e/emoy9fbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ur4w93spx"/><path class="s4wbi-f4t"/><path class="byw5_3baq"/><path class="emoy9fbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:clipboard-paste-duotone"} {...others} />);
}

export default Component;
