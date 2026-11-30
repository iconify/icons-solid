import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nl9fwzbux.css';
import '../../css/a/ayse7bc4j.css';
import '../../css/z/z0e9aobdd.css';
import '../../css/c/cfgyg9btk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMe2FHdQi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nl9fwzbux"/><path class="ayse7bc4j"/></mask><g mask="url(#SVGMe2FHdQi)"><path class="z0e9aobdd"/><path class="cfgyg9btk"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stone-filled"} {...others} />);
}

export default Component;
