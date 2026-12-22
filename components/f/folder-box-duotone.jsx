import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/axm0etb0s.css';
import '../../css/r/rro4o4b1g.css';
import '../../css/l/loro8z0lr.css';
import '../../css/o/o2gfuebkg.css';
import '../../css/a/aonux2bnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="axm0etb0s"/><path class="rro4o4b1g"/><path class="loro8z0lr"/><path class="o2gfuebkg"/><path class="aonux2bnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:folder-box-duotone"} {...others} />);
}

export default Component;
