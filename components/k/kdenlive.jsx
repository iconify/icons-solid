import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gjw244z6s.css';
import '../../css/i/ixg089brt.css';
import '../../css/f/fjg6ieggq.css';
import '../../css/j/je5l7jlym.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="gjw244z6s"/><path class="ixg089brt"/><path class="fjg6ieggq"/><path class="je5l7jlym"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:kdenlive"} {...others} />);
}

export default Component;
