import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gmenpsbha.css';
import '../../css/e/ed8uleb5p.css';
import '../../css/x/xgh851mrn.css';
import '../../css/r/ruskcibkl.css';
import '../../css/n/n15nkyt7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gmenpsbha"/><path class="ed8uleb5p"/><path class="xgh851mrn"/><path class="ruskcibkl"/><path class="n15nkyt7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mound-shovel-filled"} {...others} />);
}

export default Component;
