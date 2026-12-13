import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x9fq2rb_a.css';
import '../../css/f/fk9pm9y9u.css';
import '../../css/z/zkxp1j4hp.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="x9fq2rb_a"/><path class="fk9pm9y9u"/><path class="zkxp1j4hp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:statamic"} {...others} />);
}

export default Component;
