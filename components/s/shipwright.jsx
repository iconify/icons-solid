import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m9058-baz.css';
import '../../css/g/gaoa6qf1f.css';
import '../../css/e/ehad-bczn.css';
import '../../css/d/din2oibue.css';
import '../../css/z/zvu-z9bhq.css';
import '../../css/s/szndp0-3c.css';

const viewBox = {"width":128,"height":128};
const content = `<path paint-order="markers fill stroke" class="m9058-baz"/><path class="gaoa6qf1f"/><path class="ehad-bczn"/><path class="din2oibue"/><path class="zvu-z9bhq"/><path class="szndp0-3c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:shipwright"} {...others} />);
}

export default Component;
