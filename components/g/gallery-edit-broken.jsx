import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/p/purfzcv8s.css';
import '../../css/e/ecg6y-6ej.css';
import '../../css/n/nyaz-lbba.css';
import '../../css/g/g0zx5eecl.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="purfzcv8s"/><path class="ecg6y-6ej"/><path class="nyaz-lbba"/><path class="g0zx5eecl"/><path class="ca9gzg5fx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-edit-broken"} {...others} />);
}

export default Component;
