import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/em3y75frz.css';
import '../../css/z/z_26mrcru.css';
import '../../css/k/k76cdyaze.css';
import '../../css/j/j523bmi0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="em3y75frz"/><circle class="z_26mrcru"/><path class="k76cdyaze"/><rect class="j523bmi0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:cargo-bike"} {...others} />);
}

export default Component;
