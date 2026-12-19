import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mb97imxtj.css';
import '../../css/s/sdz_qhbyi.css';
import '../../css/g/gxujmlbui.css';
import '../../css/h/ht4mfpbjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mb97imxtj"/><rect class="sdz_qhbyi"/><rect class="gxujmlbui"/><path class="ht4mfpbjm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:boxes"} {...others} />);
}

export default Component;
