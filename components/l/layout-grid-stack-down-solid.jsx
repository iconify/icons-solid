import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ogklg204n.css';
import '../../css/a/a5qsefbhi.css';
import '../../css/j/j-439ubjr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ogklg204n"/><path class="a5qsefbhi"/><path class="j-439ubjr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-down-solid"} {...others} />);
}

export default Component;
